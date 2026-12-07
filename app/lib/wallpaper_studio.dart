import 'dart:io';

import 'package:material_ui/material_ui.dart';
import 'package:flutter/services.dart';
import 'package:path_provider/path_provider.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'wallpaper_catalog.dart';
import 'verses.dart';

class WallpaperStudioPage extends StatefulWidget {
  const WallpaperStudioPage({super.key, required this.initialVerse});
  final Verse initialVerse;
  @override
  State<WallpaperStudioPage> createState() => _WallpaperStudioPageState();
}

class _WallpaperStudioPageState extends State<WallpaperStudioPage> {
  static const _channel = MethodChannel('gitalock/wallpaper');
  static const _backgrounds = <_WallpaperBackground>[
    _WallpaperBackground('Temple dusk', Color(0xFF7A3418), Color(0xFF24100C)),
    _WallpaperBackground('Saffron dawn', Color(0xFFE69A45), Color(0xFF7A3418)),
    _WallpaperBackground('Forest calm', Color(0xFF49634B), Color(0xFF172B24)),
    _WallpaperBackground('Midnight', Color(0xFF303D5A), Color(0xFF101522)),
    _WallpaperBackground('Lotus rose', Color(0xFF985C67), Color(0xFF3C202F)),
    _WallpaperBackground('Sandstone', Color(0xFFB18B5E), Color(0xFF49321F)),
  ];
  late Verse _verse;
  int _backgroundIndex = 0;
  double _fontScale = 1;
  bool _showHindi = true,
      _showSanskrit = false,
      _showReference = true,
      _centered = true,
      _applying = false;
  final List<WallpaperImageData> _wallpapers = wallpaperCatalog;
  WallpaperImageData? _selectedWallpaper;
  String _selectedCollection = 'all';

  @override
  void initState() {
    super.initState();
    _verse = widget.initialVerse;
    _restoreDesign();
  }

  Future<void> _restoreDesign() async {
    final p = await SharedPreferences.getInstance();
    if (!mounted) return;
    setState(() {
      _backgroundIndex = (p.getInt('studio_background') ?? 0).clamp(
        0,
        _backgrounds.length - 1,
      );
      _fontScale = (p.getDouble('studio_font_scale') ?? 1).clamp(.8, 1.4);
      _showHindi = p.getBool('studio_show_hindi') ?? true;
      _showSanskrit = p.getBool('studio_show_sanskrit') ?? false;
      _showReference = p.getBool('studio_show_reference') ?? true;
      _centered = p.getBool('studio_centered') ?? true;
      final savedWallpaperId = p.getString('studio_wallpaper_id');
      for (final item in _wallpapers) {
        if (item.id == savedWallpaperId) {
          _selectedWallpaper = item;
          break;
        }
      }
      final savedRef = p.getString('studio_verse_reference');
      if (savedRef != null) {
        for (final v in gitaVerses) {
          if (v.reference == savedRef) {
            _verse = v;
            break;
          }
        }
      }
    });
  }

  Future<void> _saveDesign() async {
    final p = await SharedPreferences.getInstance();
    await p.setInt('studio_background', _backgroundIndex);
    await p.setDouble('studio_font_scale', _fontScale);
    await p.setBool('studio_show_hindi', _showHindi);
    await p.setBool('studio_show_sanskrit', _showSanskrit);
    await p.setBool('studio_show_reference', _showReference);
    await p.setBool('studio_centered', _centered);
    await p.setString('studio_verse_reference', _verse.reference);
    if (_selectedWallpaper != null) {
      await p.setString('studio_wallpaper_id', _selectedWallpaper!.id);
    } else {
      await p.remove('studio_wallpaper_id');
    }
  }

  Future<void> _chooseVerse() async {
    final chosen = await showModalBottomSheet<Verse>(
      context: context,
      isScrollControlled: true,
      builder: (context) => SafeArea(
        child: SizedBox(
          height: MediaQuery.sizeOf(context).height * .78,
          child: Column(
            children: [
              const Padding(
                padding: EdgeInsets.all(18),
                child: Text(
                  'Choose a Gita verse',
                  style: TextStyle(fontSize: 19, fontWeight: FontWeight.bold),
                ),
              ),
              Expanded(
                child: ListView.builder(
                  itemCount: gitaVerses.length,
                  itemBuilder: (context, i) {
                    final v = gitaVerses[i];
                    return ListTile(
                      title: Text(
                        v.reference,
                        style: const TextStyle(fontWeight: FontWeight.bold),
                      ),
                      subtitle: Text(
                        v.text,
                        maxLines: 2,
                        overflow: TextOverflow.ellipsis,
                      ),
                      trailing: v.reference == _verse.reference
                          ? const Icon(Icons.check_circle)
                          : null,
                      onTap: () => Navigator.pop(context, v),
                    );
                  },
                ),
              ),
            ],
          ),
        ),
      ),
    );
    if (chosen != null) setState(() => _verse = chosen);
  }

  Future<void> _apply() async {
    if (!_showHindi && !_showSanskrit) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Select Hindi meaning or Sanskrit first.'),
        ),
      );
      return;
    }
    setState(() => _applying = true);
    await _saveDesign();
    final bg = _backgrounds[_backgroundIndex];
    try {
      String? imagePath;
      if (_selectedWallpaper != null) {
        final data = await rootBundle.load(_selectedWallpaper!.asset);
        final directory = await getApplicationSupportDirectory();
        final imageFile = File(
          '${directory.path}/gitalock_wallpaper_${_selectedWallpaper!.id}',
        );
        await imageFile.writeAsBytes(
          data.buffer.asUint8List(data.offsetInBytes, data.lengthInBytes),
          flush: true,
        );
        imagePath = imageFile.path;
      }
      await _channel.invokeMethod<void>('setVerseAndOpenPicker', {
        'text': _showHindi ? _verse.text : '',
        'sanskrit': _showSanskrit ? _verse.sanskrit : '',
        'reference': _showReference ? _verse.reference : '',
        'backgroundStart': bg.start.toARGB32(),
        'backgroundEnd': bg.end.toARGB32(),
        'fontScale': _fontScale,
        'centered': _centered,
        'imagePath': imagePath,
      });
    } on PlatformException catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text(
              'Could not open wallpaper setup: ${e.message ?? e.code}',
            ),
          ),
        );
      }
    } on MissingPluginException catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
            content: Text(
              'Live wallpaper setup is currently available on Android only.',
            ),
          ),
        );
      }
    } finally {
      if (mounted) setState(() => _applying = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final bg = _backgrounds[_backgroundIndex];
    final visibleWallpapers = _selectedCollection == 'all'
        ? _wallpapers
        : _wallpapers
              .where((item) => item.collection == _selectedCollection)
              .toList();
    final collections = _wallpapers
        .map((item) => item.collection)
        .toSet()
        .toList();
    return Scaffold(
      appBar: AppBar(title: const Text('Wallpaper Studio')),
      body: ListView(
        padding: const EdgeInsets.fromLTRB(20, 8, 20, 28),
        children: [
          const Text(
            'Make this verse yours.',
            style: TextStyle(
              fontSize: 25,
              fontWeight: FontWeight.bold,
              color: Color(0xFF3A1A0F),
            ),
          ),
          const SizedBox(height: 5),
          const Text(
            'Design a calm lock-screen moment. Your choices stay on this device.',
            style: TextStyle(color: Color(0xFF8A7566)),
          ),
          const SizedBox(height: 18),
          AspectRatio(
            aspectRatio: 9 / 16,
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 25, vertical: 35),
              decoration: BoxDecoration(
                image: _selectedWallpaper == null
                    ? null
                    : DecorationImage(
                        image: AssetImage(_selectedWallpaper!.asset),
                        fit: BoxFit.cover,
                        colorFilter: ColorFilter.mode(
                          Colors.black.withValues(alpha: .28),
                          BlendMode.darken,
                        ),
                      ),
                gradient: _selectedWallpaper == null
                    ? LinearGradient(
                        begin: Alignment.topLeft,
                        end: Alignment.bottomRight,
                        colors: [bg.start, bg.end],
                      )
                    : null,
                borderRadius: BorderRadius.circular(28),
              ),
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                crossAxisAlignment: _centered
                    ? CrossAxisAlignment.center
                    : CrossAxisAlignment.start,
                children: [
                  if (_showHindi)
                    Text(
                      '“${_verse.text}”',
                      textAlign: _centered ? TextAlign.center : TextAlign.left,
                      style: TextStyle(
                        fontSize: 18 * _fontScale,
                        height: 1.5,
                        color: const Color(0xFFFFF7E8),
                        fontWeight: FontWeight.w500,
                      ),
                    ),
                  if (_showHindi && _showSanskrit) const SizedBox(height: 20),
                  if (_showSanskrit)
                    Text(
                      _verse.sanskrit,
                      textAlign: _centered ? TextAlign.center : TextAlign.left,
                      style: TextStyle(
                        fontSize: 13 * _fontScale,
                        height: 1.6,
                        color: const Color(0xFFF6DDB5),
                      ),
                    ),
                  if (_showReference) ...[
                    const SizedBox(height: 24),
                    Text(
                      _verse.reference,
                      style: const TextStyle(
                        color: Color(0xFFF0C878),
                        fontWeight: FontWeight.bold,
                        letterSpacing: 1.1,
                      ),
                    ),
                  ],
                ],
              ),
            ),
          ),
          const SizedBox(height: 18),
          OutlinedButton.icon(
            onPressed: _chooseVerse,
            icon: const Icon(Icons.menu_book_outlined),
            label: Text('Verse: ${_verse.reference}'),
          ),
          const SizedBox(height: 18),
          const Text(
            'BACKGROUND',
            style: TextStyle(
              fontSize: 11,
              letterSpacing: 1.3,
              fontWeight: FontWeight.bold,
            ),
          ),
          const SizedBox(height: 10),
          if (_wallpapers.isNotEmpty) ...[
            Text(
              '${_wallpapers.length} curated photographs',
              style: const TextStyle(fontSize: 12, color: Color(0xFF8A7566)),
            ),
            const SizedBox(height: 8),
            Wrap(
              spacing: 6,
              runSpacing: 6,
              children: [
                ChoiceChip(
                  label: const Text('All'),
                  selected: _selectedCollection == 'all',
                  onSelected: (_) =>
                      setState(() => _selectedCollection = 'all'),
                ),
                ...collections.map(
                  (collection) => ChoiceChip(
                    label: Text(_collectionLabel(collection)),
                    selected: _selectedCollection == collection,
                    onSelected: (_) =>
                        setState(() => _selectedCollection = collection),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 8),
            SizedBox(
              height: 122,
              child: ListView.separated(
                scrollDirection: Axis.horizontal,
                itemCount: visibleWallpapers.length,
                separatorBuilder: (context, index) => const SizedBox(width: 10),
                itemBuilder: (context, i) {
                  final item = visibleWallpapers[i];
                  final selected = _selectedWallpaper?.id == item.id;
                  return InkWell(
                    onTap: () => setState(() => _selectedWallpaper = item),
                    borderRadius: BorderRadius.circular(14),
                    child: SizedBox(
                      width: 86,
                      child: Column(
                        children: [
                          Expanded(
                            child: Container(
                              decoration: BoxDecoration(
                                borderRadius: BorderRadius.circular(14),
                                border: selected
                                    ? Border.all(
                                        color: const Color(0xFF3A1A0F),
                                        width: 3,
                                      )
                                    : null,
                                image: DecorationImage(
                                  image: ResizeImage(
                                    AssetImage(item.asset),
                                    width: 240,
                                  ),
                                  fit: BoxFit.cover,
                                ),
                              ),
                              child: selected
                                  ? const Align(
                                      alignment: Alignment.topRight,
                                      child: Padding(
                                        padding: EdgeInsets.all(5),
                                        child: Icon(
                                          Icons.check_circle,
                                          color: Colors.white,
                                        ),
                                      ),
                                    )
                                  : null,
                            ),
                          ),
                          const SizedBox(height: 5),
                          Text(
                            item.title,
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                            style: const TextStyle(fontSize: 10),
                          ),
                        ],
                      ),
                    ),
                  );
                },
              ),
            ),
            TextButton(
              onPressed: () => setState(() => _selectedWallpaper = null),
              child: const Text('Use gradient backgrounds instead'),
            ),
            ExpansionTile(
              tilePadding: EdgeInsets.zero,
              title: const Text('Image credits & licences'),
              subtitle: const Text('Creators, original pages and reuse terms'),
              children: _wallpapers
                  .map(
                    (item) => ListTile(
                      dense: true,
                      title: Text(item.title),
                      subtitle: SelectableText(
                        '${item.attribution.isEmpty ? item.author : item.attribution}\nChanges: cropped to fit the phone screen and combined with verse text.\n${item.license}\n${item.licenseUrl}\n${item.sourcePage}',
                        style: const TextStyle(fontSize: 11),
                      ),
                    ),
                  )
                  .toList(),
            ),
          ],
          Wrap(
            spacing: 10,
            runSpacing: 10,
            children: List.generate(_backgrounds.length, (i) {
              final item = _backgrounds[i];
              return InkWell(
                onTap: () => setState(() {
                  _selectedWallpaper = null;
                  _backgroundIndex = i;
                }),
                borderRadius: BorderRadius.circular(14),
                child: Container(
                  width: 94,
                  height: 58,
                  decoration: BoxDecoration(
                    gradient: LinearGradient(colors: [item.start, item.end]),
                    borderRadius: BorderRadius.circular(14),
                    border: _backgroundIndex == i
                        ? Border.all(color: const Color(0xFF3A1A0F), width: 3)
                        : null,
                  ),
                  child: Center(
                    child: Text(
                      item.name,
                      style: const TextStyle(
                        color: Colors.white,
                        fontSize: 10,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                  ),
                ),
              );
            }),
          ),
          const SizedBox(height: 18),
          const Text(
            'VERSE DISPLAY',
            style: TextStyle(
              fontSize: 11,
              letterSpacing: 1.3,
              fontWeight: FontWeight.bold,
            ),
          ),
          SwitchListTile(
            contentPadding: EdgeInsets.zero,
            title: const Text('Hindi meaning'),
            value: _showHindi,
            onChanged: (v) => setState(() => _showHindi = v),
          ),
          SwitchListTile(
            contentPadding: EdgeInsets.zero,
            title: const Text('Sanskrit shloka'),
            value: _showSanskrit,
            onChanged: (v) => setState(() => _showSanskrit = v),
          ),
          SwitchListTile(
            contentPadding: EdgeInsets.zero,
            title: const Text('Verse reference'),
            value: _showReference,
            onChanged: (v) => setState(() => _showReference = v),
          ),
          SwitchListTile(
            contentPadding: EdgeInsets.zero,
            title: const Text('Centered text'),
            value: _centered,
            onChanged: (v) => setState(() => _centered = v),
          ),
          Row(
            children: [
              const Expanded(child: Text('Text size')),
              Text('${(_fontScale * 100).round()}%'),
            ],
          ),
          Slider(
            value: _fontScale,
            min: .8,
            max: 1.4,
            divisions: 6,
            onChanged: (v) => setState(() => _fontScale = v),
          ),
          const SizedBox(height: 12),
          FilledButton.icon(
            onPressed: _applying ? null : _apply,
            icon: _applying
                ? const SizedBox(
                    width: 18,
                    height: 18,
                    child: CircularProgressIndicator(strokeWidth: 2),
                  )
                : const Icon(Icons.wallpaper_rounded),
            label: Text(
              _applying ? 'Opening wallpaper setup…' : 'Apply live wallpaper',
            ),
          ),
          const SizedBox(height: 8),
          const Text(
            'Android opens its system wallpaper preview. Refresh timing depends on Android and your device maker.',
            textAlign: TextAlign.center,
            style: TextStyle(fontSize: 11, color: Color(0xFF8A7566)),
          ),
        ],
      ),
    );
  }
}

class _WallpaperBackground {
  const _WallpaperBackground(this.name, this.start, this.end);
  final String name;
  final Color start;
  final Color end;
}

String _collectionLabel(String key) => switch (key) {
  'himalayan_serenity' => 'Himalayas',
  'indian_landscapes' => 'India',
  'sunrise_skies' => 'Sunrise',
  'rivers_waterfalls' => 'Rivers',
  'forest_nature' => 'Forest',
  'lotus_flowers' => 'Flowers',
  'minimal_abstract' => 'Textures',
  'heritage_architecture' => 'Heritage',
  _ => key,
};

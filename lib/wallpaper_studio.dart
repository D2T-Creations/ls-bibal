import 'package:material_ui/material_ui.dart';
import 'package:flutter/services.dart';
import 'package:shared_preferences/shared_preferences.dart';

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
      await _channel.invokeMethod<void>('setVerseAndOpenPicker', {
        'text': _showHindi ? _verse.text : '',
        'sanskrit': _showSanskrit ? _verse.sanskrit : '',
        'reference': _showReference ? _verse.reference : '',
        'backgroundStart': bg.start.toARGB32(),
        'backgroundEnd': bg.end.toARGB32(),
        'fontScale': _fontScale,
        'centered': _centered,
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
                gradient: LinearGradient(
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                  colors: [bg.start, bg.end],
                ),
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
          Wrap(
            spacing: 10,
            runSpacing: 10,
            children: List.generate(_backgrounds.length, (i) {
              final item = _backgrounds[i];
              return InkWell(
                onTap: () => setState(() => _backgroundIndex = i),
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

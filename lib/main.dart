import 'package:material_ui/material_ui.dart';
import 'package:flutter/services.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'verses.dart';
import 'wallpaper_studio.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(const GitaLockApp());
}

// Palette
const _cream = Color(0xFFFBF3E6);
const _maroon = Color(0xFF5A2A18);
const _deepMaroon = Color(0xFF3A1A0F);
const _saffron = Color(0xFFD9822B);
const _gold = Color(0xFFF0C878);
const _muted = Color(0xFF8A7566);
const _card = Color(0xFFFFFBF4);

class GitaLockApp extends StatelessWidget {
  const GitaLockApp({super.key});

  @override
  Widget build(BuildContext context) => MaterialApp(
    title: 'GitaLock',
    debugShowCheckedModeBanner: false,
    theme: ThemeData(
      useMaterial3: true,
      colorScheme: ColorScheme.fromSeed(seedColor: _saffron),
      scaffoldBackgroundColor: _cream,
      appBarTheme: const AppBarTheme(
        backgroundColor: _cream,
        foregroundColor: _deepMaroon,
        elevation: 0,
      ),
    ),
    home: const HomeScreen(),
  );
}

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});
  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  static const _wallpaperChannel = MethodChannel('gitalock/wallpaper');
  int tab = 0;
  String category = 'सभी';
  Set<String> favorites = {};
  static const categories = [
    'सभी',
    'कर्मयोग',
    'ज्ञान',
    'भक्ति',
    'ध्यान',
    'अन्य',
  ];

  @override
  void initState() {
    super.initState();
    _loadFavorites();
  }

  Future<void> _loadFavorites() async {
    final prefs = await SharedPreferences.getInstance();
    if (mounted) {
      setState(
        () =>
            favorites = (prefs.getStringList('favorite_verses') ?? []).toSet(),
      );
    }
  }

  Future<void> _applyLiveWallpaper() async {
    try {
      await _wallpaperChannel.invokeMethod<void>('setVerseAndOpenPicker', {
        'text': dailyVerse.text,
        'reference': dailyVerse.reference,
      });
    } on PlatformException catch (error) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text(
            'Could not open wallpaper setup: ${error.message ?? error.code}',
          ),
        ),
      );
    } on MissingPluginException {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Live wallpaper setup is only available on Android.'),
        ),
      );
    }
  }

  Future<void> _toggleFavorite(Verse verse) async {
    final updated = {...favorites};
    if (!updated.add(verse.reference)) updated.remove(verse.reference);
    setState(() => favorites = updated);
    final prefs = await SharedPreferences.getInstance();
    await prefs.setStringList('favorite_verses', updated.toList());
  }

  Verse get dailyVerse {
    final now = DateTime.now();
    final day = DateTime(
      now.year,
      now.month,
      now.day,
    ).difference(DateTime(now.year)).inDays;
    return gitaVerses[day % gitaVerses.length];
  }

  @override
  Widget build(BuildContext context) => Scaffold(
    appBar: AppBar(
      titleSpacing: 24,
      title: Row(
        children: [
          Container(
            width: 34,
            height: 34,
            decoration: BoxDecoration(
              color: _deepMaroon,
              borderRadius: BorderRadius.circular(11),
            ),
            child: const Icon(Icons.self_improvement, color: _gold, size: 20),
          ),
          const SizedBox(width: 10),
          const Text(
            'GitaLock',
            style: TextStyle(
              fontSize: 21,
              fontWeight: FontWeight.w700,
              letterSpacing: -.6,
            ),
          ),
        ],
      ),
      actions: [
        Padding(
          padding: const EdgeInsets.only(right: 22),
          child: Container(
            padding: const EdgeInsets.symmetric(horizontal: 11, vertical: 7),
            decoration: BoxDecoration(
              color: const Color(0xFFF1E3CC),
              borderRadius: BorderRadius.circular(30),
            ),
            child: const Row(
              children: [
                Icon(Icons.wifi_off_rounded, size: 13, color: _maroon),
                SizedBox(width: 5),
                Text(
                  'OFFLINE',
                  style: TextStyle(
                    fontSize: 10,
                    fontWeight: FontWeight.bold,
                    letterSpacing: 1,
                    color: _maroon,
                  ),
                ),
              ],
            ),
          ),
        ),
      ],
    ),
    body: SafeArea(
      child: IndexedStack(
        index: tab,
        children: [_today(), _library(), _saved(), _settings()],
      ),
    ),
    bottomNavigationBar: NavigationBar(
      selectedIndex: tab,
      onDestinationSelected: (value) => setState(() => tab = value),
      backgroundColor: _card,
      indicatorColor: const Color(0xFFF3DDBA),
      destinations: const [
        NavigationDestination(
          icon: Icon(Icons.wb_sunny_outlined),
          selectedIcon: Icon(Icons.wb_sunny),
          label: 'Today',
        ),
        NavigationDestination(
          icon: Icon(Icons.menu_book_outlined),
          selectedIcon: Icon(Icons.menu_book),
          label: 'Gita',
        ),
        NavigationDestination(
          icon: Icon(Icons.bookmark_border),
          selectedIcon: Icon(Icons.bookmark),
          label: 'Saved',
        ),
        NavigationDestination(
          icon: Icon(Icons.tune_rounded),
          selectedIcon: Icon(Icons.tune),
          label: 'Settings',
        ),
      ],
    ),
  );

  Widget _sectionLabel(String text) => Text(
    text,
    style: const TextStyle(
      fontSize: 10,
      letterSpacing: 1.6,
      fontWeight: FontWeight.bold,
      color: _muted,
    ),
  );

  Widget _today() => ListView(
    padding: const EdgeInsets.fromLTRB(24, 14, 24, 28),
    children: [
      Text(
        _dateLabel(),
        style: const TextStyle(
          fontSize: 11,
          letterSpacing: 1.7,
          fontWeight: FontWeight.w700,
          color: _muted,
        ),
      ),
      const SizedBox(height: 8),
      const SizedBox(height: 8),
      const Text(
        'A moment of\nwisdom.',
        style: TextStyle(
          fontSize: 35,
          height: 1.12,
          letterSpacing: -1.1,
          color: _deepMaroon,
          fontWeight: FontWeight.w700,
        ),
      ),
      const SizedBox(height: 22),
      _verseCard(dailyVerse, large: true),
      const SizedBox(height: 24),
      _sectionLabel('YOUR DAILY RHYTHM'),
      const SizedBox(height: 12),
      Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: const Color(0xFFF5E6CC),
          borderRadius: BorderRadius.circular(18),
        ),
        child: Row(
          children: [
            const Icon(Icons.lock_outline_rounded, size: 25, color: _maroon),
            const SizedBox(width: 13),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text(
                    'Carry the Gita with you',
                    style: TextStyle(
                      fontSize: 14,
                      fontWeight: FontWeight.bold,
                      color: _deepMaroon,
                    ),
                  ),
                  const SizedBox(height: 3),
                  const Text(
                    'Put today\u2019s verse on your home or lock screen.',
                    style: TextStyle(fontSize: 11, color: _muted),
                  ),
                  const SizedBox(height: 10),
                  Align(
                    alignment: Alignment.centerLeft,
                    child: Wrap(
                      spacing: 8,
                      children: [
                        FilledButton.tonalIcon(
                          onPressed: () => Navigator.of(context).push(
                            MaterialPageRoute<void>(
                              builder: (_) =>
                                  WallpaperStudioPage(initialVerse: dailyVerse),
                            ),
                          ),
                          icon: const Icon(Icons.palette_outlined, size: 17),
                          label: const Text('Open Wallpaper Studio'),
                        ),
                        TextButton.icon(
                          onPressed: _applyLiveWallpaper,
                          icon: const Icon(Icons.wallpaper_rounded, size: 17),
                          label: const Text('Quick apply'),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
      const SizedBox(height: 24),
      _sectionLabel('EXPLORE BY THEME'),
      const SizedBox(height: 12),
      Wrap(
        spacing: 8,
        runSpacing: 8,
        children: categories
            .skip(1)
            .map(
              (c) => ActionChip(
                label: Text(c),
                onPressed: () => setState(() {
                  category = c;
                  tab = 1;
                }),
                backgroundColor: _card,
                side: BorderSide.none,
              ),
            )
            .toList(),
      ),
    ],
  );

  Widget _library() {
    final filtered = gitaVerses
        .where((v) => category == 'सभी' || v.theme == category)
        .toList();
    return ListView(
      padding: const EdgeInsets.fromLTRB(24, 18, 24, 28),
      children: [
        const Text(
          'गीता संग्रह',
          style: TextStyle(
            fontSize: 30,
            fontWeight: FontWeight.bold,
            letterSpacing: -.8,
            color: _deepMaroon,
          ),
        ),
        const SizedBox(height: 7),
        const Text(
          'भगवद्गीता के सभी 18 अध्याय और 700 श्लोक।',
          style: TextStyle(fontSize: 13, color: _muted),
        ),
        const SizedBox(height: 18),
        SingleChildScrollView(
          scrollDirection: Axis.horizontal,
          child: Row(
            children: categories
                .map(
                  (c) => Padding(
                    padding: const EdgeInsets.only(right: 7),
                    child: ChoiceChip(
                      label: Text(c),
                      selected: category == c,
                      onSelected: (_) => setState(() => category = c),
                      selectedColor: _maroon,
                      labelStyle: TextStyle(
                        color: category == c ? Colors.white : _maroon,
                      ),
                      backgroundColor: Colors.white,
                      side: BorderSide.none,
                    ),
                  ),
                )
                .toList(),
          ),
        ),
        const SizedBox(height: 16),
        ...filtered.map(
          (v) => Padding(
            padding: const EdgeInsets.only(bottom: 10),
            child: _verseCard(v),
          ),
        ),
        const SizedBox(height: 10),
        const Text(
          '700 श्लोक \u2022 संस्कृत मूल और हिंदी अनुवाद',
          textAlign: TextAlign.center,
          style: TextStyle(fontSize: 10, color: _muted),
        ),
      ],
    );
  }

  Widget _saved() {
    final saved = gitaVerses
        .where((v) => favorites.contains(v.reference))
        .toList();
    return ListView(
      padding: const EdgeInsets.fromLTRB(24, 18, 24, 28),
      children: [
        const Text(
          'Kept close.',
          style: TextStyle(
            fontSize: 32,
            fontWeight: FontWeight.bold,
            letterSpacing: -.8,
            color: _deepMaroon,
          ),
        ),
        const SizedBox(height: 7),
        const Text(
          'Verses you want to return to.',
          style: TextStyle(fontSize: 13, color: _muted),
        ),
        const SizedBox(height: 22),
        if (saved.isEmpty)
          Container(
            padding: const EdgeInsets.symmetric(vertical: 42, horizontal: 24),
            decoration: BoxDecoration(
              color: const Color(0xFFF5E6CC),
              borderRadius: BorderRadius.circular(20),
            ),
            child: const Column(
              children: [
                Icon(Icons.bookmark_add_outlined, size: 32, color: _muted),
                SizedBox(height: 12),
                Text(
                  'Your saved verses will live here.',
                  textAlign: TextAlign.center,
                  style: TextStyle(fontSize: 16, color: _deepMaroon),
                ),
                SizedBox(height: 6),
                Text(
                  'Tap the bookmark on any verse to keep it close.',
                  textAlign: TextAlign.center,
                  style: TextStyle(fontSize: 12, color: _muted),
                ),
              ],
            ),
          )
        else
          ...saved.map(
            (v) => Padding(
              padding: const EdgeInsets.only(bottom: 10),
              child: _verseCard(v),
            ),
          ),
      ],
    );
  }

  Widget _settings() => ListView(
    padding: const EdgeInsets.fromLTRB(24, 18, 24, 28),
    children: [
      const Text(
        'Make it yours.',
        style: TextStyle(
          fontSize: 32,
          fontWeight: FontWeight.bold,
          letterSpacing: -.8,
          color: _deepMaroon,
        ),
      ),
      const SizedBox(height: 7),
      const Text(
        'Simple, private, and made for your day.',
        style: TextStyle(fontSize: 13, color: _muted),
      ),
      const SizedBox(height: 22),
      _setting(
        Icons.wifi_off_rounded,
        'Works offline',
        'भगवद्गीता के सभी 700 श्लोक और आपके सहेजे हुए श्लोक इसी डिवाइस पर रहते हैं।',
      ),
      _setting(
        Icons.shield_outlined,
        'Private by design',
        'No account. No tracking. No cloud sync.',
      ),
      _setting(
        Icons.auto_awesome_outlined,
        'Verse rotation',
        'Daily verse is active. Lock-screen automation is next.',
      ),
      _setting(
        Icons.menu_book_outlined,
        'Text source',
        'हिंदी अनुवाद: हांसी गीता भवन ट्रस्ट • संस्कृत मूल सहित • gitabhawan.org.in/gita/research',
      ),
      const SizedBox(height: 18),
      const Text(
        'GITALOCK  \u2022  EARLY ACCESS',
        textAlign: TextAlign.center,
        style: TextStyle(fontSize: 10, letterSpacing: 1.4, color: _muted),
      ),
    ],
  );

  Widget _setting(IconData icon, String title, String subtitle) => Container(
    margin: const EdgeInsets.only(bottom: 10),
    padding: const EdgeInsets.all(16),
    decoration: BoxDecoration(
      color: _card,
      borderRadius: BorderRadius.circular(17),
    ),
    child: Row(
      children: [
        Icon(icon, color: _maroon),
        const SizedBox(width: 14),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                title,
                style: const TextStyle(
                  fontSize: 15,
                  fontWeight: FontWeight.bold,
                  color: _deepMaroon,
                ),
              ),
              const SizedBox(height: 4),
              Text(
                subtitle,
                style: const TextStyle(
                  fontSize: 11,
                  height: 1.4,
                  color: _muted,
                ),
              ),
            ],
          ),
        ),
      ],
    ),
  );

  Widget _verseCard(Verse verse, {bool large = false}) {
    final isSaved = favorites.contains(verse.reference);
    return Container(
      padding: EdgeInsets.all(large ? 23 : 17),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(large ? 25 : 18),
        gradient: const LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [Color(0xFF7A3418), Color(0xFF3A1A0F)],
        ),
        boxShadow: large
            ? [
                BoxShadow(
                  color: _deepMaroon.withValues(alpha: .18),
                  blurRadius: 22,
                  offset: const Offset(0, 10),
                ),
              ]
            : [],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Container(
                padding: const EdgeInsets.symmetric(
                  horizontal: 10,
                  vertical: 6,
                ),
                decoration: BoxDecoration(
                  color: Colors.white.withValues(alpha: .12),
                  borderRadius: BorderRadius.circular(30),
                ),
                child: Text(
                  verse.theme.toUpperCase(),
                  style: const TextStyle(
                    fontSize: 9,
                    letterSpacing: 1.2,
                    fontWeight: FontWeight.bold,
                    color: Color(0xFFF6E3C0),
                  ),
                ),
              ),
              const Spacer(),
              Icon(
                Icons.format_quote_rounded,
                color: _gold.withValues(alpha: .75),
                size: large ? 28 : 21,
              ),
            ],
          ),
          SizedBox(height: large ? 20 : 12),
          Text(
            '\u201C${verse.text}\u201D',
            style: TextStyle(
              fontSize: large ? 23 : 16,
              height: large ? 1.48 : 1.45,
              color: const Color(0xFFFDF6E8),
              letterSpacing: large ? -.3 : 0,
              fontWeight: FontWeight.w500,
            ),
          ),
          const SizedBox(height: 8),
          Text(
            verse.sanskrit,
            maxLines: 3,
            overflow: TextOverflow.ellipsis,
            style: TextStyle(
              fontSize: large ? 12 : 10,
              height: 1.5,
              color: const Color(0xFFF6E3C0).withValues(alpha: .82),
            ),
          ),
          SizedBox(height: large ? 20 : 14),
          Row(
            children: [
              Expanded(
                child: Text(
                  verse.reference,
                  style: TextStyle(
                    fontSize: large ? 13 : 11,
                    fontWeight: FontWeight.bold,
                    letterSpacing: .4,
                    color: _gold,
                  ),
                ),
              ),
              IconButton(
                visualDensity: VisualDensity.compact,
                onPressed: () => _toggleFavorite(verse),
                icon: Icon(
                  isSaved ? Icons.bookmark : Icons.bookmark_border_rounded,
                  color: _gold,
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  String _dateLabel() {
    const months = [
      'JANUARY',
      'FEBRUARY',
      'MARCH',
      'APRIL',
      'MAY',
      'JUNE',
      'JULY',
      'AUGUST',
      'SEPTEMBER',
      'OCTOBER',
      'NOVEMBER',
      'DECEMBER',
    ];
    final now = DateTime.now();
    return '${months[now.month - 1]} ${now.day}  \u2022  A DAILY MOMENT';
  }
}

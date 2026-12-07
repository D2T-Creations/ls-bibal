import 'package:material_ui/material_ui.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'verses.dart';
import 'gita_audio_player.dart';

const _chapterNames = <String>[
  'अर्जुनविषादयोग',
  'सांख्ययोग',
  'कर्मयोग',
  'ज्ञानकर्मसंन्यासयोग',
  'कर्मसंन्यासयोग',
  'ध्यानयोग',
  'ज्ञानविज्ञानयोग',
  'अक्षरब्रह्मयोग',
  'राजविद्याराजगुह्ययोग',
  'विभूतियोग',
  'विश्वरूपदर्शनयोग',
  'भक्तियोग',
  'क्षेत्रक्षेत्रज्ञविभागयोग',
  'गुणत्रयविभागयोग',
  'पुरुषोत्तमयोग',
  'दैवासुरसम्पद्विभागयोग',
  'श्रद्धात्रयविभागयोग',
  'मोक्षसंन्यासयोग',
];

int _chapterOf(Verse verse) =>
    int.tryParse(
      RegExp(r'(\d+)\.(\d+)').firstMatch(verse.reference)?.group(1) ?? '',
    ) ??
    0;

const _readerThemes = <String>[
  'सभी',
  'कर्मयोग',
  'ज्ञान',
  'भक्ति',
  'ध्यान',
  'अन्य',
];

class GitaReaderPage extends StatefulWidget {
  const GitaReaderPage({super.key, this.initialTheme});
  final String? initialTheme;
  @override
  State<GitaReaderPage> createState() => _GitaReaderPageState();
}

class _GitaReaderPageState extends State<GitaReaderPage> {
  final _search = TextEditingController();
  int? _chapter;
  String? _theme;
  String _query = '';
  String? _lastReference;

  @override
  void initState() {
    super.initState();
    _theme = widget.initialTheme;
    SharedPreferences.getInstance().then((p) {
      if (mounted) {
        setState(
          () => _lastReference = p.getString('gita_last_read_reference'),
        );
      }
    });
  }

  @override
  void didUpdateWidget(covariant GitaReaderPage oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.initialTheme != widget.initialTheme) {
      _theme = widget.initialTheme;
    }
  }

  @override
  void dispose() {
    _search.dispose();
    super.dispose();
  }

  Verse? get _lastVerse {
    for (final v in gitaVerses) {
      if (v.reference == _lastReference) return v;
    }
    return null;
  }

  List<Verse> get _results {
    final q = _query.trim().toLowerCase();
    return gitaVerses.where((v) {
      if (_chapter != null && _chapterOf(v) != _chapter) {
        return false;
      }
      if (_theme != null && v.theme != _theme) return false;
      if (q.isEmpty) return true;
      final ref = v.reference.replaceAll(RegExp(r'[^0-9.]'), '');
      final number = q.replaceAll(RegExp(r'[^0-9.]'), '');
      return v.text.toLowerCase().contains(q) ||
          v.sanskrit.toLowerCase().contains(q) ||
          v.reference.toLowerCase().contains(q) ||
          (number.isNotEmpty && ref.contains(number));
    }).toList();
  }

  Future<void> _openVerse(Verse verse) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('gita_last_read_reference', verse.reference);
    if (!mounted) return;
    setState(() => _lastReference = verse.reference);
    await Navigator.of(context).push(
      MaterialPageRoute<void>(
        builder: (_) => GitaVerseDetailPage(verse: verse),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final results = _results;
    final last = _lastVerse;
    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 16, 20, 28),
      children: [
        const Text(
          'गीता संग्रह',
          style: TextStyle(
            fontSize: 30,
            fontWeight: FontWeight.bold,
            color: Color(0xFF3A1A0F),
          ),
        ),
        const SizedBox(height: 5),
        const Text(
          '18 अध्याय · 700 श्लोक · ऑफलाइन अध्ययन',
          style: TextStyle(color: Color(0xFF8A7566)),
        ),
        const SizedBox(height: 16),
        TextField(
          controller: _search,
          onChanged: (s) => setState(() => _query = s),
          decoration: InputDecoration(
            hintText: 'श्लोक संख्या, हिंदी या संस्कृत शब्द खोजें',
            prefixIcon: const Icon(Icons.search),
            suffixIcon: _query.isEmpty
                ? null
                : IconButton(
                    icon: const Icon(Icons.close),
                    onPressed: () {
                      _search.clear();
                      setState(() => _query = '');
                    },
                  ),
            filled: true,
            fillColor: Colors.white,
            border: OutlineInputBorder(
              borderRadius: BorderRadius.circular(16),
              borderSide: BorderSide.none,
            ),
          ),
        ),
        const SizedBox(height: 10),
        Wrap(
          spacing: 6,
          children: _readerThemes
              .map(
                (theme) => ChoiceChip(
                  label: Text(theme),
                  selected: (_theme ?? 'सभी') == theme,
                  onSelected: (_) => setState(() {
                    _theme = theme == 'सभी' ? null : theme;
                    _chapter = null;
                  }),
                ),
              )
              .toList(),
        ),
        if (last != null) ...[
          const SizedBox(height: 14),
          Card(
            color: const Color(0xFFF5E6CC),
            child: ListTile(
              leading: const Icon(
                Icons.history_rounded,
                color: Color(0xFF5A2A18),
              ),
              title: const Text(
                'पढ़ना जारी रखें',
                style: TextStyle(fontWeight: FontWeight.bold),
              ),
              subtitle: Text('${last.reference} · अध्याय ${_chapterOf(last)}'),
              trailing: const Icon(Icons.arrow_forward_ios, size: 16),
              onTap: () => _openVerse(last),
            ),
          ),
        ],
        const SizedBox(height: 18),
        if (_query.isEmpty && _chapter == null && _theme == null) ...[
          const Text(
            'सभी 18 अध्याय',
            style: TextStyle(
              fontSize: 18,
              fontWeight: FontWeight.bold,
              color: Color(0xFF3A1A0F),
            ),
          ),
          const SizedBox(height: 10),
          ...List.generate(18, (i) {
            final chapter = i + 1;
            final count = gitaVerses
                .where((v) => _chapterOf(v) == chapter)
                .length;
            return Card(
              color: Colors.white,
              margin: const EdgeInsets.only(bottom: 8),
              child: ListTile(
                leading: CircleAvatar(
                  backgroundColor: const Color(0xFFF3DDBA),
                  foregroundColor: const Color(0xFF5A2A18),
                  child: Text('$chapter'),
                ),
                title: Text(
                  _chapterNames[i],
                  style: const TextStyle(fontWeight: FontWeight.w600),
                ),
                subtitle: Text('$count श्लोक'),
                trailing: const Icon(Icons.chevron_right),
                onTap: () => setState(() => _chapter = chapter),
              ),
            );
          }),
        ] else ...[
          Row(
            children: [
              if (_chapter != null)
                IconButton(
                  onPressed: () => setState(() => _chapter = null),
                  icon: const Icon(Icons.arrow_back),
                ),
              Expanded(
                child: Text(
                  _chapter == null
                      ? 'खोज परिणाम (${results.length})'
                      : 'अध्याय $_chapter · ${_chapterNames[_chapter! - 1]}',
                  style: const TextStyle(
                    fontWeight: FontWeight.bold,
                    fontSize: 17,
                  ),
                ),
              ),
              if (_chapter != null)
                TextButton(
                  onPressed: () => setState(() => _chapter = null),
                  child: const Text('सभी अध्याय'),
                ),
            ],
          ),
          if (results.isEmpty)
            const Padding(
              padding: EdgeInsets.all(24),
              child: Text(
                'कोई श्लोक नहीं मिला। दूसरा शब्द या संख्या आज़माएँ।',
                textAlign: TextAlign.center,
              ),
            )
          else
            ...results.map(
              (v) => Card(
                color: Colors.white,
                margin: const EdgeInsets.only(bottom: 8),
                child: ListTile(
                  title: Text(
                    v.reference,
                    style: const TextStyle(
                      fontWeight: FontWeight.bold,
                      color: Color(0xFF5A2A18),
                    ),
                  ),
                  subtitle: Padding(
                    padding: const EdgeInsets.only(top: 5),
                    child: Text(
                      v.text,
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                    ),
                  ),
                  trailing: const Icon(Icons.chevron_right),
                  onTap: () => _openVerse(v),
                ),
              ),
            ),
        ],
        const SizedBox(height: 14),
        const Text(
          'शब्द-दर-शब्द अर्थ केवल सत्यापित और संदर्भित स्रोत मिलने पर जोड़े जाएँगे।',
          style: TextStyle(fontSize: 11, color: Color(0xFF8A7566)),
        ),
      ],
    );
  }
}

class GitaVerseDetailPage extends StatelessWidget {
  const GitaVerseDetailPage({super.key, required this.verse});
  final Verse verse;
  @override
  Widget build(BuildContext context) => Scaffold(
    backgroundColor: const Color(0xFFFBF3E6),
    appBar: AppBar(title: Text(verse.reference)),
    body: ListView(
      padding: const EdgeInsets.all(22),
      children: [
        Text(
          verse.sanskrit,
          style: const TextStyle(
            fontSize: 23,
            height: 1.9,
            color: Color(0xFF3A1A0F),
          ),
          textAlign: TextAlign.center,
        ),
        const SizedBox(height: 18),
        GitaAudioPlayer(verse: verse),
        const SizedBox(height: 24),
        const Text(
          'हिंदी अर्थ',
          style: TextStyle(
            fontWeight: FontWeight.bold,
            color: Color(0xFF8A7566),
          ),
        ),
        const SizedBox(height: 8),
        Text(
          verse.text,
          style: const TextStyle(
            fontSize: 19,
            height: 1.7,
            color: Color(0xFF3A1A0F),
          ),
        ),
        const SizedBox(height: 24),
        Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: const Color(0xFFF5E6CC),
            borderRadius: BorderRadius.circular(16),
          ),
          child: const Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'शब्द-दर-शब्द अर्थ',
                style: TextStyle(
                  fontWeight: FontWeight.bold,
                  fontSize: 16,
                  color: Color(0xFF3A1A0F),
                ),
              ),
              SizedBox(height: 7),
              Text(
                'इस श्लोक के लिए अभी सत्यापित शब्दार्थ-स्रोत उपलब्ध नहीं है। इसलिए अनुमानित अर्थ दिखाने के बजाय इसे खाली रखा गया है।',
                style: TextStyle(height: 1.5, color: Color(0xFF6D5848)),
              ),
            ],
          ),
        ),
      ],
    ),
  );
}

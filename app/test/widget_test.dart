import 'package:material_ui/material_ui.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:hindu/main.dart';
import 'package:hindu/verses.dart';
import 'package:hindu/gita_audio_player.dart';

void main() {
  setUp(() => SharedPreferences.setMockInitialValues({}));

  testWidgets('GitaLock opens on the daily verse screen', (tester) async {
    await tester.pumpWidget(const GitaLockApp());
    await tester.pumpAndSettle();
    expect(find.text('GitaLock'), findsOneWidget);
    expect(find.text('A moment of\nwisdom.'), findsOneWidget);
    expect(find.textContaining('गीता '), findsOneWidget);
  });

  test('audio URL is generated from the canonical verse reference', () {
    expect(
      GitaAudioPlayer.audioUrlForReference('गीता 2.47'),
      'https://raw.githubusercontent.com/D2T-Creations/ls-bibal/main/audio/2.47.mp3',
    );
    expect(
      GitaAudioPlayer.audioUrlForReference('गीता 18.78'),
      'https://raw.githubusercontent.com/D2T-Creations/ls-bibal/main/audio/18.78.mp3',
    );
  });

  testWidgets('Today screen opens Wallpaper Studio', (tester) async {
    await tester.pumpWidget(const GitaLockApp());
    await tester.pumpAndSettle();
    await tester.scrollUntilVisible(
      find.text('Open Wallpaper Studio'),
      200,
      scrollable: find.byType(Scrollable).first,
    );
    await tester.tap(find.text('Open Wallpaper Studio'));
    await tester.pumpAndSettle();
    expect(find.text('Wallpaper Studio'), findsOneWidget);
    await tester.pumpAndSettle();
    await tester.scrollUntilVisible(
      find.text('BACKGROUND'),
      200,
      scrollable: find.byType(Scrollable).first,
    );
    expect(find.text('BACKGROUND'), findsOneWidget);
    await tester.scrollUntilVisible(
      find.text('Apply live wallpaper'),
      200,
      scrollable: find.byType(Scrollable).first,
    );
    expect(find.text('Apply live wallpaper'), findsOneWidget);
  });

  testWidgets('Gita tab lists all 18 chapters and chapter verses', (
    tester,
  ) async {
    await tester.pumpWidget(const GitaLockApp());
    await tester.pumpAndSettle();
    await tester.tap(find.text('Gita').last);
    await tester.pumpAndSettle();
    expect(gitaVerses.length, 700);
    expect(find.text('सभी 18 अध्याय'), findsOneWidget);
    expect(find.text('अर्जुनविषादयोग'), findsOneWidget);
    await tester.tap(find.text('अर्जुनविषादयोग'));
    await tester.pumpAndSettle();
    expect(find.text('गीता 1.1'), findsOneWidget);
  });

  testWidgets('Gita search finds a verse by number and Sanskrit text', (
    tester,
  ) async {
    await tester.pumpWidget(const GitaLockApp());
    await tester.pumpAndSettle();
    await tester.tap(find.text('Gita').last);
    await tester.pumpAndSettle();

    await tester.enterText(find.byType(TextField), '1.1');
    await tester.pumpAndSettle();
    expect(find.text('गीता 1.1'), findsOneWidget);
    await tester.enterText(find.byType(TextField), 'धर्मक्षेत्रे');
    await tester.pumpAndSettle();
    expect(find.text('गीता 1.1'), findsOneWidget);
  });

  testWidgets('Reader can continue from the last saved position', (
    tester,
  ) async {
    SharedPreferences.setMockInitialValues({
      'gita_last_read_reference': 'गीता 2.47',
    });
    await tester.pumpWidget(const GitaLockApp());
    await tester.pumpAndSettle();
    await tester.tap(find.text('Gita').last);
    await tester.pumpAndSettle();
    expect(find.text('पढ़ना जारी रखें'), findsOneWidget);
    await tester.tap(find.text('पढ़ना जारी रखें'));
    await tester.pumpAndSettle();
    expect(find.text('गीता 2.47'), findsOneWidget);
    expect(find.text('शब्द-दर-शब्द अर्थ'), findsOneWidget);
  });
}

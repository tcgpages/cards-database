import { Card } from "../../../interfaces"
import Set from "../EP08"

const card: Card = {
	set: Set,
	name: { ja: "エンペルト" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "ジェットスキーに まけない そくどで およぐ。つばさの へりは するどく りゅうひょうを せつだんする。" },
	stage: "Stage2",
	evolveFrom: { ja: "ポッタイシ" },
	level: "49",

	attacks: [
		{
			name: { ja: "デュアルスプラッシュ" },
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のポケモン2匹に、それぞれ30ダメージ。" },
		},
		{
			name: { ja: "みんなでなみのり" },
			damage: "50+",
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "自分のベンチポケモンの数×10ダメージを追加。コインを1回投げウラなら、自分のベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 690698,
				tcgplayer: 609349,
			},
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 690698 },
		},
	],
	rarity: "None",
	dexId: [395],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../DPt-EPp"

const card: Card = {
	set: Set,
	name: { ja: "エンペルト" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "プライドを きずつける ものは りゅうひょうをも せつだんする つばさで まっぷたつに する。" },
	stage: "Stage2",
	evolveFrom: { ja: "ポッタイシ" },
	level: 47,

	attacks: [
		{
			name: { ja: "はたきおとす" },
			damage: 40,
			cost: ["Water", "Colorless"],
			effect: { ja: "相手の手札から、オモテを見ないでカードを1枚選び、トラッシュ。" },
		},
		{
			name: { ja: "ジェットスマッシュ" },
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、70ダメージ。次の自分の番、自分は「ジェットスマッシュ」を使えない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 678475,
				tcgplayer: 609057,
			},
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678475,
				tcgplayer: 609057,
			},
		},
	],
	rarity: "None",
	dexId: [395],
}

export default card

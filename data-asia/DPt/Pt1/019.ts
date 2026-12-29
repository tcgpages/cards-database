import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ヘルガーG" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],
	stage: "Basic",
	level: 45,

	attacks: [
		{
			name: { ja: "くろいなきごえ" },
			damage: 20,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手はにげるができず、ポケパワーも使えない。" },
		},
		{
			name: { ja: "ダークスラッシュ" },
			damage: "40+",
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、自分の悪エネルギーを1個トラッシュしてよい。その場合、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678601,
				tcgplayer: 607097,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678601,
				tcgplayer: 607097,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [229],
	suffix: "SP",
}

export default card

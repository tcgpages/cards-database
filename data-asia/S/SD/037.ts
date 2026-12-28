import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "バチンウニ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "棘の 先から 電気を 放つ。 鋭い 歯で 岩に ついた 海藻を こそいで 食べる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ビリビリニードル" },
			damage: "30×",
			cost: ["Lightning", "Lightning"],
			effect: { ja: "コインを4回投げ、オモテの数×30ダメージ。オモテが2回以上なら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481879,
				tcgplayer: 594944,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [871],
}

export default card

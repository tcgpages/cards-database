import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "カメール" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ゼニガメ" },
	level: 25,

	attacks: [
		{
			name: { ja: "おうふくビンタ" },
			damage: "20×",
			cost: ["Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×20ダメージ。" },
		},
		{
			name: { ja: "ロケットタックル" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "自分にも10ダメージ。コインを1回投げオモテなら、次の相手の番、自分はワザのダメージを受けない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678606,
				tcgplayer: 607111,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678606,
				tcgplayer: 607111,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [8],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "グライオン" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "尻尾で 木の枝に ぶら下がり 獲物を 観察する。 すきを 見て 上空から 襲いかかる。" },
	stage: "Stage1",
	evolveFrom: { ja: "グライガー" },

	attacks: [
		{
			name: { ja: "かんせつしばり" },
			damage: 20,
			cost: ["Fighting"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、手札からエネルギーを出してつけられない。" },
		},
		{
			name: { ja: "どくづき" },
			damage: 60,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564004,
				tcgplayer: 603577,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564004 },
		},
	],
	rarity: "Uncommon",
	dexId: [472],
}

export default card

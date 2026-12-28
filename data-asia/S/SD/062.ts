import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ドラピオン" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 140,
	types: ["Darkness"],

	description: { ja: "砂の悪魔と 呼ばれるほど 獰猛だが カバルドンには ケンカも 売らず おとなしい。" },
	stage: "Stage1",
	evolveFrom: { ja: "スコルピ" },

	attacks: [
		{
			name: { ja: "ハードプレス" },
			damage: 80,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "ポイズンアタック" },
			damage: 130,
			cost: ["Darkness", "Darkness", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482004,
				tcgplayer: 594969,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [452],
}

export default card

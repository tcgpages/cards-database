import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "フォクスライ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "狙った 獲物は こっそり マーキング。 においを 辿って 油断 したころ 盗みに 来るぞ。" },
	stage: "Stage1",
	evolveFrom: { ja: "クスネ" },

	attacks: [
		{
			name: { ja: "どろぼう" },
			damage: 20,
			cost: ["Darkness"],
			effect: { ja: "相手の手札を見て、その中からカードを1枚選び、相手の山札の下にもどす。" },
		},
		{
			name: { ja: "やみのキバ" },
			damage: 90,
			cost: ["Darkness", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568552 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [828],
}

export default card

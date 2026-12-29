import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "ワタシラガ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "頭の 綿毛で つくった 糸は 光沢があり とても 美しい。 ガラル地方の 名産品。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒメンカ" },

	attacks: [
		{
			name: { ja: "めぐみのわたげ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から草エネルギーを3枚まで選び、ベンチポケモンに好きなようにつける。そして山札を切る。" },
		},
		{
			name: { ja: "このは" },
			damage: 30,
			cost: ["Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568449 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [830],
}

export default card

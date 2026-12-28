import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "バタフリー" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "花の ミツが 大好物。 わずかな 花粉で 花畑の 場所を 探し出すことが できる。" },
	stage: "Stage2",
	evolveFrom: { ja: "トランセル" },

	attacks: [
		{
			name: { ja: "ちょうのまい" },
			cost: ["Grass"],
			effect: { ja: "自分の山札から基本エネルギーを1枚選び、このポケモンにつける。そして山札を切る。つけた場合、このポケモンのHPを「40」回復する。" },
		},
		{
			name: { ja: "かぜおこし" },
			damage: 70,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 564306 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564306 },
		},
	],
	rarity: "Uncommon",
	dexId: [12],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../20th"

const card: Card = {
	set: Set,
	name: { ja: "ディグダ" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],

	description: { ja: "地下１メートルくらいを 掘りすすみ 木の根っこなどを かじって 生きる。 たまに 地上に 顔を出す。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "やまほり" },
			cost: ["Fighting"],
			effect: { ja: "相手の山札を上から1枚見て、もとにもどす。のぞむなら、その山札を切ってよい。" },
		},
		{
			name: { ja: "どろかけ" },
			damage: 20,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563059,
				tcgplayer: 605204,
			},
		},
	],
	rarity: "None",
	dexId: [50],
}

export default card

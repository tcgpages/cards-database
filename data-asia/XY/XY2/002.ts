import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "トランセル" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "鋼鉄のように 硬い 殻で やわらかい 中身を 守っている。 進化するまで じっと 耐えている。" },
	stage: "Stage1",
	evolveFrom: { ja: "キャタピー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "てきおうしんか" },
			effect: { ja: "このポケモンは、最初の自分の番や出したばかりの番でも進化できる。" },
		},
	],

	attacks: [
		{
			name: { ja: "かたくなる" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンは「60」以下のワザのダメージを受けない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564305,
				tcgplayer: 603378,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564305 },
		},
	],
	rarity: "Common",
	dexId: [11],
}

export default card

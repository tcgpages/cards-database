import { Card } from "../../../interfaces"
import Set from "../SMA"

const card: Card = {
	set: Set,
	name: { ja: "ヨーテリー" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "キャンキャン 吠えたり しないので マンション暮らしの トレーナーに 人気の 高い ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふるいたてる" },
			cost: ["Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使うワザの、相手のバトルポケモンへのダメージは「+20」される。" },
		},
		{
			name: { ja: "かみつく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 565186 },
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [506],
}

export default card

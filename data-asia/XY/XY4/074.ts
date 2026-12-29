import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "レジギガス" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "特殊な 氷山や 岩石 マグマから 自分の 姿に 似た ポケモンを つくったと 言われる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひるませる" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンが使うワザのダメージは「-40」される。" },
		},
		{
			name: { ja: "ヘビーインパクト" },
			damage: 100,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564032,
				tcgplayer: 603619,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564032 },
		},
	],
	rarity: "Rare",
	dexId: [486],
}

export default card

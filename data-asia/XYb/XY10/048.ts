import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ドータクン" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 100,
	types: ["Metal"],

	description: { ja: "ドータクンに 祈りを ささげると 雨が 降り 作物を 育てると 古代の 人々は 信じていた。" },
	stage: "Stage1",
	evolveFrom: { ja: "ドーミラー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "はがねのようさい" },
			effect: { ja: "このポケモンがいるかぎり、自分のベンチポケモン全員は、相手のポケモンが使うワザのダメージや効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ガードプレス" },
			damage: 60,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-20」される。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562990,
				tcgplayer: 602932,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562990 },
		},
	],
	rarity: "Uncommon",
	dexId: [437],
}

export default card

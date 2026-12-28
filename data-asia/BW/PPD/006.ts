import { Card } from "../../../interfaces"
import Set from "../PPD"

const card: Card = {
	set: Set,
	name: { ja: "ギアル" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],

	description: { ja: "必ず 決まった 組み合わせの  ２つの 体を 回転 させて  エネルギーを 生みだしている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "こうちょく" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-20」される。" },
		},
		{
			name: { ja: "はさむ" },
			damage: 20,
			cost: ["Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604929,
				cardmarket: 568177,
			},
		},
	],
	rarity: "None",
	dexId: [599],
}

export default card

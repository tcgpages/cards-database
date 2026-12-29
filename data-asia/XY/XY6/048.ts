import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "ラティオスEX" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 170,
	types: ["Dragon"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ファストレイド" },
			damage: 40,
			cost: ["Psychic"],
			effect: { ja: "このワザは、先攻プレイヤーの最初の番でも使える。" },
		},
		{
			name: { ja: "ひかりのはどう" },
			damage: 110,
			cost: ["Water", "Psychic", "Psychic", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンは相手のポケモンが使うワザの効果を受けない。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563657,
				tcgplayer: 603843,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563657 },
		},
	],
	rarity: "Double rare",
	dexId: [381],
}

export default card

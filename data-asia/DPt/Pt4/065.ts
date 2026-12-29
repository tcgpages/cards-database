import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "アルセウス" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: { ja: "1000ぼんの うでで うちゅうを つくった ポケモンとして しんわに えがかれている。" },
	stage: "Basic",
	level: 100,

	attacks: [
		{
			name: { ja: "スチールバリア" },
			damage: 40,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、自分は、「ポケモンLV.X」からワザのダメージや効果を受けない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676215,
				tcgplayer: 607648,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 676215 },
		},
	],
	rarity: "Holo Rare",
	dexId: [493],
}

export default card

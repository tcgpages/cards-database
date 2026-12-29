import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "フシギバナ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],

	description: { ja: "雨の降った 翌日は 背中の 花の 香りが 強まる。 香りに 誘われ ポケモンが 集まる。" },
	stage: "Stage2",
	evolveFrom: { ja: "フシギソウ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "はなのかおり" },
			effect: { ja: "自分の山札からポケモンを1枚選び、相手に見せてから、手札に加える。そして山札を切る。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "どくのこな" },
			damage: 70,
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569236,
				tcgplayer: 601428,
			},
		},
	],
	rarity: "Rare",
	dexId: [3],
}

export default card

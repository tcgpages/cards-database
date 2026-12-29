import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "リリーラ" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "およそ １億年前の 海底で 暮らしていた 古代の ポケモン。 科学の 力で 復活した。" },
	stage: "RESTORED",
	evolveFrom: { ja: "ねっこの化石 リリーラ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "たいこのよびごえ" },
			effect: { ja: "この特性は、このカードがトラッシュにあるなら、自分の番に1回使える。このカードを、自分の山札の下にもどす。" },
		},
	],

	attacks: [
		{
			name: { ja: "スパイラルドレイン" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "このポケモンのHPを「10」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567515,
				tcgplayer: 602745,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567515,
				tcgplayer: 602745,
			},
		},
	],
	rarity: "Common",
	dexId: [345],
}

export default card

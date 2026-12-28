import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "レジギガス" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: { ja: "なわで しばった たいりくを ひっぱって うごかしたという でんせつが のこされている。" },
	stage: "Basic",
	level: 52,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "スロースタート" },
			effect: { ja: "このポケモンは、相手のサイドの枚数が3枚以下になるまで、ワザを使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "にぎりつぶす" },
			damage: 120,
			cost: ["Water", "Fighting", "Metal", "Colorless"],
			effect: { ja: "ダメージを与えるとき、すでに相手にダメージカウンターがのっているなら、このワザのダメージは「40」になる。" },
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
				cardmarket: 698414,
				tcgplayer: 606995,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698414,
				tcgplayer: 606995,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [486],
}

export default card

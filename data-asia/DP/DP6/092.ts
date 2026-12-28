import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "リザードン" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],

	description: { ja: "ちじょう １４００メートル まで ハネを つかって とぶことができる。 こうねつの ほのおを はく。" },
	stage: "Stage2",
	evolveFrom: { ja: "リザード" },
	level: 76,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "エナジーバーン" },
			effect: { ja: "このポケモンについているエネルギーは、すべて炎エネルギーになる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ほのおのうず" },
			damage: 100,
			cost: ["Fire", "Fire", "Fire", "Fire"],
			effect: { ja: "自分のエネルギーを2個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690651,
				tcgplayer: 608118,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 690651,
				tcgplayer: 608118,
			},
		},
	],
	rarity: "Ultra Rare",
	dexId: [6],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "リザードン" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 150,
	types: ["Fire"],

	description: { ja: "地上 １４００メートル まで 羽を つかって 飛ぶことができる。 高熱の 炎を はく。" },
	stage: "Stage2",
	evolveFrom: { ja: "リザード" },
	level: 76,

	abilities: [
		{
			type: "Ability",
			name: { ja: "エナジーバーン" },
			effect: { ja: "このポケモンについているエネルギーは、すべて炎タイプになる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ほのおのうず" },
			damage: 200,
			cost: ["Fire", "Fire", "Fire", "Fire"],
			effect: { ja: "このポケモンについているエネルギーを3個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562467,
				tcgplayer: 606084,
			},
		},
	],
	rarity: "Rare",
	dexId: [6],
}

export default card

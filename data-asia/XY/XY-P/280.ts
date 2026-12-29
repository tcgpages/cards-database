import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "リザードン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 150,
	types: ["Fire"],

	description: { ja: "地上 １４００メートル まで 羽を つかって 飛ぶことができる。 高熱の 炎を はく。" },
	stage: "Stage2",
	evolveFrom: { ja: "リザード" },
	level: "76",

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
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 602184,
				cardmarket: 554108,
			},
		},
	],
	rarity: "Promo",
	dexId: [6],
}

export default card

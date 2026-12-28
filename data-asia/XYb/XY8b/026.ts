import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "ライコウ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],

	description: { ja: "体内で 渦巻く 力を 電撃として 出しながら 大地を 駆け巡る 荒々しい ポケモン。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ひかるからだ" },
			effect: { ja: "このポケモンに雷エネルギーがついているなら、このポケモンが受けるワザのダメージは「-20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "サンダーランス" },
			damage: "50+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている雷エネルギーの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563409,
				tcgplayer: 604110,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563409 },
		},
	],
	rarity: "Rare",
	dexId: [243],
}

export default card

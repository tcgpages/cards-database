import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ウツボット" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "ジャングルの 奥地に ウツボット ばかり いる 地帯が あって 行ったら ２度と 帰ってこれない。" },
	stage: "Stage2",
	evolveFrom: { ja: "ウツドン" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ただようかおり" },
			effect: { ja: "このポケモンについている草エネルギーを1個選び、トラッシュする。その後、相手のバトルポケモンをどくとこんらんにする。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "スパイラルドレイン" },
			damage: 60,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564058,
				tcgplayer: 603540,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564058 },
		},
	],
	rarity: "Rare",
	dexId: [71],
}

export default card

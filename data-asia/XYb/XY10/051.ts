import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ゲノセクトEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 180,
	types: ["Metal"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "カセットチェンジ" },
			effect: { ja: "このポケモンについている「ポケモンのどうぐ」を選び、自分の手札にもどす。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ラピッドブラスター" },
			damage: "100+",
			cost: ["Metal", "Metal", "Metal"],
			effect: { ja: "このポケモンについている鋼エネルギーを好きなだけトラッシュし、トラッシュした鋼エネルギーの数×20ダメージを追加。" },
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
				cardmarket: 562993,
				tcgplayer: 602935,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562993 },
		},
	],
	rarity: "Double rare",
	dexId: [649],
}

export default card

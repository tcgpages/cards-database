import { Card } from "../../../interfaces"
import Set from "../SVJL"

const card: Card = {
	set: Set,
	name: { ja: "エンテイ" },
	illustrator: "toriyufu",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: { ja: "エンテイが ほえると 世界の どこかの 火山が 噴火すると 言われている。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "プレッシャー" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、相手のバトルポケモンが使うワザのダメージは「-20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "ブレイズボール" },
			damage: "60+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている炎エネルギーの数×20ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 770849,
				tcgplayer: 588624,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [244],
}

export default card

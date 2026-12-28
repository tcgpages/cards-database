import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "フワライド" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: { ja: "人や ポケモンを 運ぶ。 ただし 風に 流されてしまうので 行き先を 決められない。" },
	stage: "Stage1",
	evolveFrom: { ja: "フワンテ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ふわふわバルーン" },
			effect: { ja: "相手の場にいる「プラズマ団」のポケモンの数ぶん、このポケモンが使うワザに必要な無エネルギーは少なくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "くつがえす" },
			damage: 70,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンについている特殊エネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567539,
				tcgplayer: 602717,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567539,
				tcgplayer: 602717,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [426],
}

export default card

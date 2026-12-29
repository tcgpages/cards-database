import { Card } from "../../../interfaces"
import Set from "../SVN"

const card: Card = {
	set: Set,
	name: { ja: "ミュウex" },
	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 180,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "リスタート" },
			effect: { ja: "自分の番に1回使える。自分の手札が3枚になるように、山札を引く。" },
		},
	],

	attacks: [
		{
			name: { ja: "ゲノムハック" },
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンが持っているワザを1つ選び、このワザとして使う。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 807543,
				tcgplayer: 632755,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [151],
}

export default card

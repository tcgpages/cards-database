import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,
	name: { ja: "カビゴン" },
	illustrator: "Saki Hayashiro",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "くいだめ" },
			effect: { ja: "このポケモンがバトル場にいるなら、自分の番に1回使えて、使ったなら、自分の番は終わる。自分の手札が7枚になるように、山札を引く。" },
		},
	],

	attacks: [
		{
			name: { ja: "のしかかり" },
			damage: 100,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570458 },
		},
	],
	regulationMark: "D",
	rarity: "Secret Rare",
	dexId: [143],
}

export default card

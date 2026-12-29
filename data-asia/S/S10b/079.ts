import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,
	name: { ja: "ケッキングV" },
	illustrator: "Saki Hayashiro",
	category: "Pokemon",
	hp: 230,
	types: ["Colorless"],
	stage: "Basic",
	suffix: "V",

	abilities: [
		{
			type: "Ability",
			name: { ja: "なまけぐせ" },
			effect: { ja: "自分のサイドの残り枚数が6枚・4枚・2枚なら、このポケモンはワザが使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ヘビーインパクト" },
			damage: 260,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576730 },
		},
	],
	regulationMark: "F",
	rarity: "Ultra Rare",
	dexId: [289],
}

export default card

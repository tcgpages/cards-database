import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ジュカインEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 170,
	types: ["Grass"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ねむけどく" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをどくとねむりにする。" },
		},
		{
			name: { ja: "アサシンクロー" },
			damage: "60+",
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手のバトルポケモンが特殊状態なら、70ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563519,
				tcgplayer: 603974,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563519 },
		},
	],
	rarity: "Double rare",
	dexId: [254],
}

export default card

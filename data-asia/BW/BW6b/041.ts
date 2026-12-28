import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "ホワイトキュレムEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 180,
	types: ["Dragon"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ドラゴンストリーム" },
			damage: 60,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分のトラッシュから基本エネルギーを1枚選び、このポケモンにつける。" },
		},
		{
			name: { ja: "コールドフレア" },
			damage: 150,
			cost: ["Fire", "Fire", "Water", "Colorless"],
			effect: { ja: "このポケモンについている炎エネルギーを2個トラッシュし、相手のバトルポケモンをやけどにする。" },
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568488,
				tcgplayer: 601651,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 568488 },
		},
	],
	rarity: "Rare",
	dexId: [646],
}

export default card

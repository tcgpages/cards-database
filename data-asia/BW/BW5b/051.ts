import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ホウオウEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 160,
	types: ["Fire"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ふしちょう" },
			effect: {
				ja: "この特性は、このカードがトラッシュにあるなら、自分の番に1回使える。コインを1回投げオモテなら、自分のトラッシュから、それぞれちがうタイプの基本エネルギー3枚を、このカードにつけてベンチに出す。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "レインボーバーン" },
			damage: "20+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている基本エネルギーのタイプの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569125,
				tcgplayer: 601525,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 569125 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [250],
}

export default card

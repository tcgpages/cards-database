import { Card } from "../../../interfaces"
import Set from "../XYH"

const card: Card = {
	set: Set,
	name: { ja: "ディアンシーEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 150,
	types: ["Fairy"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "きらめきのヴェール" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、自分のポケモン全員が、相手のポケモンから受けるワザのダメージは「-30」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "ミラクルステージ" },
			damage: "60+",
			cost: ["Fairy", "Colorless", "Colorless"],
			effect: { ja: "場にスタジアムが出ているなら、50ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562873,
				tcgplayer: 605427,
			},
		},
	],
	rarity: "None",
	dexId: [719],
}

export default card

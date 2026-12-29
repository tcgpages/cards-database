import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ドーブル" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "おとなになると なかまから せなかに あしあとの マークを つけられる しゅうせいを もつ。" },
	stage: "Basic",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "にがおえ" },
			effect: {
				ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。相手の手札を見て、その中の「サポーター」を1枚選ぶ。その後、選んだカードの効果を、このパワーの効果として使う。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "しっぽビンタ" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669064,
				tcgplayer: 608856,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 669064 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669064 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669064 },
		},
	],
	rarity: "Holo Rare",
	dexId: [235],
}

export default card

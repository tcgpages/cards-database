import { Card } from "../../../interfaces"
import Set from "../SVOD"

const card: Card = {
	set: Set,
	name: { ja: "ダイゴのメレシー" },
	illustrator: "Ligton",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "生まれてから 数億年の間 地底で 眠っていた。 洞窟を 掘ると たまに 出てくる。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ストーンパレス" },
			effect: {
				ja: "このポケモンがベンチにいるかぎり、自分の「ダイゴのポケモン」全員が、相手のポケモンから受けるワザのダメージは「-30」される。この効果は、この特性を持つポケモンが何匹いても、重ならない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "マジカルショット" },
			damage: 80,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 812458,
				tcgplayer: 619276,
			},
		},
	],
	regulationMark: "I",
	rarity: "None",
	dexId: [703],
}

export default card

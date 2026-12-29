import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "アブソルex" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],
	stage: "Basic",
	suffix: "ex",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "カースドアイズ" },
			effect: {
				ja: "このパワーは、自分の番に、このカードを手札からベンチに出したとき、1回使うことができる。相手のポケモン1匹のダメージカウンターを3個選び、相手の別のポケモン1匹にのせ替える。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ねんどうは" },
			damage: 30,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "ダメージカウンターがのっている相手のベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765735 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765735 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [359],
}

export default card

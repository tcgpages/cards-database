import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "カイリキー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],
	stage: "Stage2",
	evolveFrom: { ja: "ゴーリキー" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "はりきり" },
			effect: { ja: "相手の場にポケモンexがいるなら、このポケモンが使うワザの、バトルポケモンに与えるダメージは、「+30」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "かわらわり" },
			damage: 40,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "このワザは、相手の抵抗力・すべての効果に関係なく、ダメージを与える。" },
		},
		{
			name: { ja: "クロスチョップ" },
			damage: "60+",
			cost: ["Fighting", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765720 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765720 },
		},
	],
	rarity: "Rare",
	dexId: [68],
}

export default card

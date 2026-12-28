import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "プテラ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "ひみつのコハク" },
	level: 47,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "はっくつ" },
			effect: {
				ja: "自分の番に1回使える。自分の山札から、「かいの化石」「こうらの化石」「ひみつのコハク」のうち1枚を選び、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "はかいこうせん" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676184,
				tcgplayer: 607645,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676184,
				tcgplayer: 607645,
			},
		},
	],
	rarity: "Rare",
	dexId: [142],
}

export default card

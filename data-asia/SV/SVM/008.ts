import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ドレディア" },
	illustrator: "Jiro Sasumo",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],

	description: { ja: "どんなに 手間と お金を かけても 人の手で 咲かせるよりも 野生で 咲く 花の ほうが 美しい。" },
	stage: "Stage1",
	evolveFrom: { ja: "チュリネ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "にほんばれ" },
			effect: { ja: "このポケモンがいるかぎり、自分の草または炎ポケモンが使うワザの、相手のバトルポケモンへのダメージは「+20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "かいてんアタック" },
			damage: 60,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801235,
				tcgplayer: 630162,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [549],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "バルビート" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "水の きれいな 池に 生息。 夜に なると お尻が 光り 点滅させて 仲間と 会話。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "アクロバット" },
			damage: "10+",
			cost: ["Grass"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージを追加。" },
		},
		{
			name: { ja: "ついげき" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンが特殊状態なら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563843,
				tcgplayer: 603718,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563843 },
		},
	],
	rarity: "Common",
	dexId: [313],
}

export default card

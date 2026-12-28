import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "クチート" },
	illustrator: "Terada Tera",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: { ja: "ツノが 変形して できた 大あごが 頭に ついている。 鉄骨を 噛み切ってしまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おおきなアゴ" },
			damage: "30×",
			cost: ["Metal", "Metal", "Metal"],
			effect: { ja: "相手の手札の枚数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735221 },
		},
	],
	regulationMark: "J",
	rarity: "Uncommon",
	dexId: [303],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../SMJ"

const card: Card = {
	set: Set,
	name: { ja: "ラランテス" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],

	description: { ja: "鮮やかな 体色を 保つには 非常に 手間が かかるが それを 趣味にする 好事家も いるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "カリキリ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "にほんばれ" },
			effect: { ja: "このポケモンがいるかぎり、自分の草または炎ポケモンが使うワザの、相手のバトルポケモンへのダメージは「+20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "ソーラービーム" },
			damage: 80,
			cost: ["Grass", "Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564807,
				tcgplayer: 596622,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [754],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../BKc"

const card: Card = {
	set: Set,
	name: { ja: "ギギアル" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],

	description: { ja: "ちびギアを 高速回転させて 弾き飛ばす 攻撃を 繰り出す。 ちびギアが 戻れないと 危険。" },
	stage: "Stage1",
	evolveFrom: { ja: "ギアル" },

	attacks: [
		{
			name: { ja: "きんぞくおん" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "ガードプレス" },
			damage: 60,
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-20」される。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 605007,
				cardmarket: 569834,
			},
		},
	],
	rarity: "None",
	dexId: [600],
}

export default card

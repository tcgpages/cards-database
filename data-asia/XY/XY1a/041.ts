import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "キリキザン" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: { ja: "数匹の コマタナを 戦わせ 傷つき 動けなくなった 獲物を 真っ二つにする 怖い ポケモン。" },
	stage: "Stage1",
	evolveFrom: { ja: "コマタナ" },

	attacks: [
		{
			name: { ja: "きんぞくおん" },
			cost: ["Metal"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "メタルスラッガー" },
			damage: 40,
			cost: ["Metal", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使う「メタルスラッガー」のダメージは「+40」される。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564531,
				tcgplayer: 603119,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564531,
				tcgplayer: 603119,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [625],
}

export default card

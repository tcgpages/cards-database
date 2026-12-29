import { Card } from "../../../interfaces"
import Set from "../DS"

const card: Card = {
	set: Set,
	name: { ja: "レックウザ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 120,
	types: ["Dragon"],

	description: { ja: "雲より はるか上の オゾン層に 生息しているため 地上から 姿を 見ることは できない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "りゅうのはどう" },
			damage: 40,
			cost: ["Lightning"],
			effect: { ja: "自分の山札を上から2枚トラッシュする。" },
		},
		{
			name: { ja: "ひきさく" },
			damage: 90,
			cost: ["Fire", "Lightning", "Colorless"],
			effect: { ja: "このワザのダメージは、相手のバトルポケモンにかかっている効果の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569198,
				tcgplayer: 602821,
			},
		},
	],
	rarity: "None",
	dexId: [384],
}

export default card

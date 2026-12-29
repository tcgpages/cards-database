import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ヤジロン" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "一本足で 回転しながら 移動する。 古代の 遺跡から 見つかった 珍しい ポケモン。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Θ（シータ）ストップ" },
			effect: { ja: "このポケモンは、相手のポケモンからの特性の効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "フューチャースピン" },
			cost: ["Psychic"],
			effect: { ja: "自分または相手の山札を上から3枚見て、好きな順番に入れ替えて、山札の上にもどす。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563544,
				tcgplayer: 603906,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563544 },
		},
	],
	rarity: "Common",
	dexId: [343],
}

export default card

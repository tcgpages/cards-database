import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "ムウマージ" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "じゅもんの ような 怪しい 鳴き声で 相手を 苦しめる。 神出鬼没の ポケモン。" },
	stage: "Stage1",
	evolveFrom: { ja: "ムウマ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ねじれたじゅもん" },
			effect: {
				ja: "この特性は、このカードを手札から出して進化させたとき、1回使える。相手は相手自身の手札をすべて山札にもどし、山札を切る。その後、相手は相手自身のサイドの残り枚数ぶん、山札を引く。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ふかくのろう" },
			damage: 60,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563413,
				tcgplayer: 604101,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563413 },
		},
	],
	rarity: "Rare",
	dexId: [429],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "メタグロス" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 150,
	types: ["Metal"],

	description: { ja: "メタングが 合体して 生まれた。 ４つの 脳を 持つ メタグロスは スーパーコンピュータ並みの 知能。" },
	stage: "Stage2",
	evolveFrom: { ja: "メタング" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Θ（シータ）ダブル" },
			effect: { ja: "このポケモンは、「ポケモンのどうぐ」を2枚までつけられる。" },
		},
	],

	attacks: [
		{
			name: { ja: "マシンガンスタンプ" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の手札の枚数×10ダメージを追加。" },
		},
		{
			name: { ja: "ガードプレス" },
			damage: 80,
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-20」される。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563562,
				tcgplayer: 603951,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563562,
				tcgplayer: 603951,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [376],
}

export default card

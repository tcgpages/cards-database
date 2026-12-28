import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "フラージェス" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 110,
	types: ["Fairy"],

	description: { ja: "テリトリーは 見事な 花園。 草花の 放つ エネルギーを 浴びて 自分の パワーにするのだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "フラエッテ" },

	attacks: [
		{
			name: { ja: "ブリリアントサーチ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から好きなカードを3枚まで選び、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "はなふぶき" },
			cost: ["Fairy"],
			effect: { ja: "相手のポケモン全員に、それぞれ20ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564356,
				tcgplayer: 603352,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564356 },
		},
	],
	rarity: "Rare",
	dexId: [671],
}

export default card

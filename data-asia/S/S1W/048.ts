import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "チラチーノ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "塵ひとつ 許せない 潔癖。 体から 染み出る 油を 巣に 塗りつけ コーティングする。" },
	stage: "Stage1",
	evolveFrom: { ja: "チラーミィ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "やりくり" },
			effect: { ja: "自分の番に、自分の手札を1枚トラッシュするなら、1回使える。自分の山札を2枚引く。" },
		},
	],

	attacks: [
		{
			name: { ja: "エネアシスト" },
			damage: 40,
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュから基本エネルギーを1枚選び、ベンチポケモンにつける。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568561 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [573],
}

export default card

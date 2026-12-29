import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "ハリーセン" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "全身の 小さな 針は ウロコが 変化したもの。 刺さると 毒で 気を失う。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "どくのトゲ" },
			effect: { ja: "このポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンをどくにする。" },
		},
	],

	attacks: [
		{
			name: { ja: "ベノムショック" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンがどくなら、60ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568483 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [211],
}

export default card

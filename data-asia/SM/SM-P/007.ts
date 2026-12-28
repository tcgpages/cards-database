import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "クワガノン" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 150,
	types: ["Lightning"],

	description: { ja: "お腹に ある 発電器官で 電気を 起こす。 電撃ビームで とりポケモンも 圧倒する。" },
	stage: "Stage2",
	evolveFrom: { ja: "デンヂムシ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ストロングチャージ" },
			effect: { ja: "自分の番に1回使える。自分の山札にある草エネルギーと雷エネルギーを1枚ずつ、自分のポケモンに好きなようにつける。そして山札を切る。" },
		},
	],

	attacks: [
		{
			name: { ja: "エレクトロキャノン" },
			damage: 150,
			cost: ["Lightning", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを、3個トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598084,
				cardmarket: 468394,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [738],
}

export default card

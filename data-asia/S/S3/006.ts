import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "モクロー" },
	illustrator: "HYOGONOSUKE",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "飛行しながら 切れ味 鋭い 羽根を 飛ばし 近距離では 強烈な キックを 叩きこむ。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "スカイサーカス" },
			effect: { ja: "この番、自分の手札から「とりつかい」を出して使っていたなら、このポケモンがワザを使うためのエネルギーは、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "かぜのつぶて" },
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹に、60ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568711 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [722],
}

export default card
